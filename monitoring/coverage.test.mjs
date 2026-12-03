import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {completeCoverage,expectedRefs} from './coverage.mjs';
test('committed inventory covers both connected accounts',async()=>{
  const projects=JSON.parse(await readFile(new URL('./projects.json',import.meta.url)));
  assert.equal(completeCoverage(projects),true);
});
test('coverage rejects removed, duplicate and unexpected projects',()=>{
  const all=expectedRefs.map(ref=>({ref}));
  assert.equal(completeCoverage(all),true);
  for(const input of [null,[],all.slice(1),[all[0],all[0],all[2]],[...all,{ref:'extra'}]]) assert.equal(completeCoverage(input),false);
});
