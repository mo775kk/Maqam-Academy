'use strict';
const fs=require('node:fs');
const sql=fs.readFileSync(require('node:path').join(__dirname,'academy-cloud-schema.sql'),'utf8');
const tables=['academy_profiles','academy_staff_roles','academy_classes','academy_class_members','academy_assignments','academy_sessions','academy_reviews','academy_attendance'];
for(const table of tables){
  if(!new RegExp('create table if not exists public\\.'+table+'\\b','i').test(sql))throw new Error('Missing table: '+table);
  if(!new RegExp('alter table public\\.'+table+' enable row level security','i').test(sql))throw new Error('RLS is not enabled: '+table);
}
if(!/revoke all on public\.academy_profiles[\s\S]*?from anon, authenticated/i.test(sql))throw new Error('Client grants must be explicitly revoked before least-privilege grants.');
if(!/security definer\s+set search_path = ''/i.test(sql))throw new Error('Security-definer helper must pin an empty search_path.');
if(/create policy[^;]*on public\.academy_staff_roles/i.test(sql))throw new Error('Staff role table must not have client policies.');
if((sql.match(/create policy /gi)||[]).length<18)throw new Error('Expected explicit per-table RLS policies are missing.');
console.log('Academy cloud schema static checks passed: 8 tables protected by RLS, least-privilege grants and private role helper.');
