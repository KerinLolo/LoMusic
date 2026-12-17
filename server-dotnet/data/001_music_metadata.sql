-- 小白璃修改：仅对尚未添加这三列的旧收藏库执行一次。
BEGIN IMMEDIATE;
ALTER TABLE music ADD COLUMN music_name_native TEXT;
ALTER TABLE music ADD COLUMN artist_name_main TEXT NOT NULL DEFAULT '';
ALTER TABLE music ADD COLUMN artist_name_native TEXT;
COMMIT;
