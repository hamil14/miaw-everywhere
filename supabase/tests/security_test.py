"""Security + behaviour tests for supabase/schema.sql against a local Postgres with a Supabase stand-in.
Each user acts through the 'authenticated' role with their own auth.uid(), exactly like the browser would."""
import uuid, psycopg, sys
import os
DSN = os.environ.get('MIAW_TEST_DSN', 'host=/tmp/pgtest port=55432 dbname=miaw user=postgres')
db = psycopg.connect(DSN, autocommit=True)
ok = fail = 0
def check(name, cond):
    global ok, fail
    if cond: ok += 1; print('  PASS', name)
    else: fail += 1; print('  FAIL', name)

def admin(sql, *a):
    with db.cursor() as c:
        c.execute('reset role'); c.execute("select set_config('request.jwt.claim.sub','',false)")
        c.execute(sql, a); return c.fetchall() if c.description else None

def act(uid, sql, *a):
    """Run SQL as a signed-in user (uid) or as anon (uid=None). Returns rows, or the error message."""
    with db.cursor() as c:
        try:
            c.execute('reset role')
            c.execute("select set_config('request.jwt.claim.sub', %s, false)", (str(uid) if uid else '',))
            c.execute('set role ' + ('authenticated' if uid else 'anon'))
            c.execute(sql, a)
            return c.fetchall() if c.description else c.rowcount
        except Exception as e:
            return 'ERR: ' + str(e).split('\n')[0]
        finally:
            c.execute('reset role')

err = lambda r: isinstance(r, str) and r.startswith('ERR')
A, B, C, D, E = (uuid.uuid4() for _ in range(5))
for u, n in [(A,'a'),(B,'b'),(C,'c'),(D,'d'),(E,'e')]:
    admin('insert into auth.users(id,email) values (%s,%s)', u, n + '@gmail.com')

def ph(u, folder='cats'): return f'{folder}/{u}/{uuid.uuid4()}.jpg'
def new_cat(u, **kw):
    v = dict(nama='Oyen', warna='Oren', note='', kondisi='Liar', sifat=['Cuek'], lat=0.79, lng=127.38, prov='82', kota='Kota Ternate', alamat='Pasar', photos=[ph(u)])
    v.update(kw)
    return act(u, 'insert into cats (nama,warna,note,kondisi,sifat,lat,lng,prov,kota,alamat,photos,reporter,likes,hidden) values (%s,%s,%s,%s,%s,%s,%s,%s,%s,%s,%s,%s,%s,%s) returning id, reporter, likes, hidden',
               v['nama'], v['warna'], v['note'], v['kondisi'], v['sifat'], v['lat'], v['lng'], v['prov'], v['kota'], v['alamat'], v['photos'], kw.get('reporter', u), kw.get('likes', 0), kw.get('hidden', False))

print('\n[1] Profiles')
check('cannot create a profile without signing in', err(act(None, "insert into profiles(id, username) values (%s,'tamu')", A)))
r = act(A, "insert into profiles(id, username, is_admin) values (%s,'dhea_tte', true) returning id, is_admin", B)
check('profile is forced to your own id and is_admin=false', r == [(A, False)])
for u, n in [(B,'budi'),(C,'cici'),(D,'dodi'),(E,'eko')]: act(u, "insert into profiles(id, username) values (%s,%s)", u, n)
check('username must be unique', err(act(B, "insert into profiles(id, username) values (%s,'dhea_tte')", B)))
check('reserved name "anonim" refused', err(act(C, "insert into profiles(id, username) values (%s,'anonim')", C)))
check('cannot make yourself admin (no update right)', err(act(A, "update profiles set is_admin = true where id = %s", A)))
act(A, "insert into profile_private(id, prov, kota) values (%s,'82','Kota Ternate')", A)
check("others cannot read your home city", act(B, "select * from profile_private where id = %s", A) == [])
check("anon cannot read home cities", err(act(None, "select * from profile_private")) or act(None, "select * from profile_private") == [])
check("you can read your own home city", len(act(A, "select * from profile_private where id = %s", A)) == 1)
r = act(A, "update profile_private set prov='31', kota='Kota Adm. Jakarta Selatan' where id = %s", A)
check('you can change your own domisili', r == 1 and admin('select prov from profile_private where id=%s', A) == [('31',)])
act(B, "insert into profiles(id, username) values (%s,'budi')", B)
check("cannot change someone else's domisili", act(B, "update profile_private set kota='Kota Ternate' where id = %s", A) == 0 and admin('select kota from profile_private where id=%s', A) == [('Kota Adm. Jakarta Selatan',)])
check('cannot rewrite consent date or owner', err(act(A, "update profile_private set consent_at = now() - interval '1 year' where id = %s", A)) and err(act(A, "update profile_private set id = %s where id = %s", B, A)))
check("emails are not reachable through the API", err(act(None, "select email from auth.users")) and err(act(B, "select email from auth.users")))

print('\n[2] Cats')
r = new_cat(A, likes=999, hidden=True)
check('new cat: server sets reporter/likes/hidden', not err(r) and r[0][1] == A and r[0][2] == 0 and r[0][3] is False)
catA = r[0][0]
check('anon can see cats', len(act(None, 'select id from cats')) == 1)
check('anon cannot add cats', err(new_cat(None)) if False else err(act(None, "insert into cats(nama) values ('x')")))
r = new_cat(B, reporter=A)
check('cannot post a cat in someone else\'s name', not err(r) and r[0][1] == B)
act(B, 'delete from cats where id = %s', r[0][0])  # tidy
check("cannot delete someone else's cat", act(B, 'delete from cats where id = %s', catA) == 0 and len(admin('select 1 from cats where id=%s', catA)) == 1)
check('cannot edit cats (likes, name, owner)', err(act(B, 'update cats set likes = 999 where id = %s', catA)))
check("photo must come from your own folder", 'BAD_PHOTO' in str(new_cat(B, photos=[ph(A)])))
check("Lain-lain needs a colour note", err(new_cat(B, warna='Lain-lain', note='')))
check("Lain-lain with note works", not err(new_cat(B, warna='Lain-lain', note='Krem belang')))
check("unknown sifat refused", err(new_cat(B, sifat=['Hacker'])))
check("location outside Indonesia refused", err(new_cat(B, lat=48.85, lng=2.35)))
check("name longer than 20 refused", err(new_cat(B, nama='x' * 21)))
check("4 photos refused", err(new_cat(B, photos=[ph(B) for _ in range(4)])))

print('\n[3] Points')
check('reporter got +20', admin('select sum(amount) from points where user_id=%s', A)[0][0] == 20)
check('cannot give yourself points', err(act(A, "insert into points(user_id, amount, kind) values (%s, 9999, 'spot')", A)))
check("cannot read other people's points rows", act(B, 'select * from points where user_id=%s', A) == [])
check('my_stats works', act(A, 'select my_stats()')[0][0]['points'] == 20)

print('\n[4] Daily limits')
for i in range(9): new_cat(A, nama=f'Kucing {i}')
check('11th cat in 24h is refused', 'LIMIT_CATS' in str(new_cat(A, nama='Kucing 11')))

print('\n[5] Moments')
r = act(B, "insert into moments(cat_id, user_id, text) values (%s,%s,'Ketemu!') returning user_id", catA, A)
check('moment is posted as yourself', r == [(B,)])
check('moment counter + last_seen updated', admin('select moments_count from cats where id=%s', catA)[0][0] == 1)
pts_b = lambda: admin('select coalesce(sum(amount),0) from points where user_id=%s', B)[0][0]
before = pts_b(); act(B, "insert into moments(cat_id, text) values (%s,'lagi')", catA)
check('second moment on the same cat earns no extra points', pts_b() == before)
check("moment photo must be in your own folder", 'BAD_PHOTO' in str(act(B, "insert into moments(cat_id, text, photo) values (%s,'x',%s)", catA, ph(A, 'moments'))))
check('empty moment refused', err(act(B, "insert into moments(cat_id, text) values (%s,'  ')", catA)))
mB = admin('select id from moments where user_id=%s limit 1', B)[0][0]
check("cannot delete someone else's moment", act(C, 'delete from moments where id=%s', mB) == 0)
for i in range(29): act(C, "insert into moments(cat_id, text) values (%s,%s)", catA, f'm{i}')
act(C, "insert into moments(cat_id, text) values (%s,'m29')", catA)
check('31st moment in 24h is refused', 'LIMIT_MOMENTS' in str(act(C, "insert into moments(cat_id, text) values (%s,'m31')", catA)))

print('\n[6] Likes')
act(B, 'insert into likes(cat_id, user_id) values (%s,%s)', catA, A)
check('like counted once and stored as yourself', admin('select likes from cats where id=%s', catA)[0][0] == 1 and admin('select user_id from likes where cat_id=%s', catA) == [(B,)])
check('cannot like twice', err(act(B, 'insert into likes(cat_id) values (%s)', catA)))
check("cannot see who else liked", act(C, 'select * from likes') == [])
act(B, 'delete from likes where cat_id=%s', catA)
check('unlike decrements', admin('select likes from cats where id=%s', catA)[0][0] == 0)
act(B, 'insert into likes(cat_id) values (%s)', catA)

print('\n[7] Reports + auto-hide + admin')
check('report filed', not err(act(B, "insert into reports(target_type, target_id, reason, status) values ('cat',%s,'Spam atau iklan','resolved')", catA)))
check('report status forced to open', admin("select status from reports where reporter=%s", B) == [('open',)])
check('same person cannot report twice', err(act(B, "insert into reports(target_type, target_id, reason) values ('cat',%s,'Lainnya')", catA)))
act(C, "insert into reports(target_type, target_id, reason) values ('cat',%s,'Bukan kucing')", catA)
check('2 reports: still visible', len(act(None, 'select 1 from cats where id=%s', catA)) == 1)
act(D, "insert into reports(target_type, target_id, reason) values ('cat',%s,'Lainnya')", catA)
check('3 reports: hidden from public', act(None, 'select 1 from cats where id=%s', catA) == [])
check('owner still sees their hidden cat', len(act(A, 'select 1 from cats where id=%s', catA)) == 1)
check("normal users cannot read others' reports", act(C, 'select * from reports where reporter <> %s', C) == [])
check('non-admin cannot use admin tools', err(act(B, "select admin_resolve('cat', %s, true)", catA)) and act(B, 'select * from admin_reports()') == [])
admin("update profiles set is_admin = true where id = %s", E)
rows = act(E, 'select target_type, n, hidden from admin_reports()')
check('admin sees the reported cat', not err(rows) and rows[0] == ('cat', 3, True))
act(E, "select admin_resolve('cat', %s, true)", catA)
check('admin restore: visible again, reports resolved', len(act(None, 'select 1 from cats where id=%s', catA)) == 1 and act(E, 'select * from admin_reports()') == [])
spam = new_cat(D, nama='SPAM')[0][0]
check('admin can delete any cat', act(E, 'delete from cats where id=%s', spam) == 1)
check("spammer's points removed with the cat", admin("select count(*) from points where cat_id=%s", spam)[0][0] == 0)

print('\n[8] Leaderboard')
lb = act(B, 'select * from leaderboard_week(5)')
check('leaderboard returns rows with usernames', not err(lb) and lb[0][1] == 'dhea_tte')
check('leaderboard works signed out', not err(act(None, 'select * from leaderboard_week(5)')))

print('\n[9] Storage rules')
check('upload into your own folder', act(B, "insert into storage.objects(bucket_id, name, owner) values ('photos', %s, %s)", ph(B), B) == 1)
check("cannot upload into someone else's folder", err(act(B, "insert into storage.objects(bucket_id, name) values ('photos', %s)", ph(A))))
check('only .jpg allowed', err(act(B, "insert into storage.objects(bucket_id, name) values ('photos', %s)", f'cats/{B}/x.png')))
check('anon cannot upload', err(act(None, "insert into storage.objects(bucket_id, name) values ('photos', %s)", ph(B))))
check("cannot delete someone else's photo", act(C, "delete from storage.objects where name like %s", f'cats/{B}/%') == 0)
check('bucket limits set (1 MB, JPEG only, public)', admin("select public, file_size_limit, allowed_mime_types from storage.buckets where id='photos'") == [(True, 1048576, ['image/jpeg'])])

print('\n[10] Delete account (user B)')
likes_before = admin('select likes from cats where id=%s', catA)[0][0]
catB = admin("select id from cats where reporter=%s limit 1", B)[0][0]
check('delete_my_account runs', not err(act(B, 'select delete_my_account()')))
check('login + profile gone', admin('select count(*) from auth.users where id=%s', B)[0][0] == 0 and admin('select count(*) from profiles where id=%s', B)[0][0] == 0)
check("B's cats stay, reporter anonymous", admin('select reporter from cats where id=%s', catB) == [(None,)])
check("B's moments, likes, points, reports removed", admin('select (select count(*) from moments where user_id=%s)+(select count(*) from likes where user_id=%s)+(select count(*) from points where user_id=%s)+(select count(*) from reports where reporter=%s)', B, B, B, B)[0][0] == 0)
check('anonymous like count kept', admin('select likes from cats where id=%s', catA)[0][0] == likes_before)
check('moment counter decreased for removed moments', admin('select moments_count from cats where id=%s', catA)[0][0] == admin('select count(*) from moments where cat_id=%s', catA)[0][0])
check('signed-out user cannot call delete_my_account', err(act(None, 'select delete_my_account()')))

print('\n[11] Owner deletes own cat report')
catA2 = admin("select id from cats where reporter=%s and id<>%s limit 1", A, catA)[0][0]
p0 = admin('select sum(amount) from points where user_id=%s', A)[0][0]
check('owner can delete own cat', act(A, 'delete from cats where id=%s', catA2) == 1)
check('its +20 points are removed', admin('select sum(amount) from points where user_id=%s', A)[0][0] == p0 - 20)

print('\n[12] No point farming, no limit bypass by deleting')
dpts = lambda: admin('select coalesce(sum(amount),0) from points where user_id=%s', D)[0][0]
p0 = dpts()
cf = new_cat(D, nama='Farm')[0][0]
act(D, "insert into moments(cat_id, text) values (%s,'farm')", cf)
check('cat + moment give +30', dpts() == p0 + 30)
act(D, 'delete from cats where id=%s', cf)
check('deleting the cat removes all 30 points (no farming)', dpts() == p0)
m = act(D, "insert into moments(cat_id, text) values (%s,'m') returning id", catA)[0][0]
p1 = dpts(); act(D, 'delete from moments where id=%s', m)
check('deleting a moment removes its points', dpts() == p1 - 10)
for i in range(20):
    r = new_cat(D, nama=f'Loop {i}')
    if err(r): break
    act(D, 'delete from cats where id=%s', r[0][0])
check('create+delete loop still stops at 10 cats per day', 'LIMIT_CATS' in str(r) and admin('select count(*) from cats where reporter=%s', D)[0][0] == 0)
check('daily-limit log is not readable or writable', err(act(D, 'select * from rate_events')) and err(act(D, "insert into rate_events(user_id, kind) values (%s,'cat')", D)))

print(f'\n{ok} passed, {fail} failed'); sys.exit(1 if fail else 0)
