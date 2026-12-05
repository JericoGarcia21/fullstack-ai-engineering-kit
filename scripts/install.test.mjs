import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {install,destinations} from './install.mjs';
import {localLinkErrors,requiredSkills,filesIn} from './validate.mjs';
for(const agent of Object.keys(destinations))test(`${agent}: dry run, complete portable copy, no overwrite`,()=>{
  const target=fs.mkdtempSync(path.join(os.tmpdir(),'kit-install-'));
  try {
    const preview=install({agent,target});assert.equal(preview.length,requiredSkills.length);assert.deepEqual(fs.readdirSync(target),[]);
    install({agent,target,write:true});
    assert.equal(fs.readdirSync(path.join(target,destinations[agent])).length,9);
    for(const file of filesIn(path.join(target,destinations[agent])).filter(file=>file.endsWith('.md')))assert.deepEqual(localLinkErrors(file,target),[],file);
    for(const name of requiredSkills){const dir=path.join(target,destinations[agent],name);assert.ok(fs.existsSync(path.join(dir,'references','guide.md')));assert.deepEqual(localLinkErrors(path.join(dir,'SKILL.md'),target),[]);}
    for(const file of ['guide.md','retrieval.md','agents.md','evaluation.md','training.md']) { const installed=path.join(target,destinations[agent],'ai-engineering','references',file); assert.ok(fs.existsSync(installed)); assert.deepEqual(localLinkErrors(installed,target),[]); }
    for(const file of ['guide.md']) { const installed=path.join(target,destinations[agent],'cinematic-product-video','references',file); assert.ok(fs.existsSync(installed)); assert.deepEqual(localLinkErrors(installed,target),[]); }
    { const installed=path.join(target,destinations[agent],'security-engineering','references','http-security-headers.md'); assert.ok(fs.existsSync(installed)); assert.deepEqual(localLinkErrors(installed,target),[]); }
    assert.ok(!fs.existsSync(path.join(target,destinations[agent],'app-video-tutorials')));
    const marker=path.join(target,destinations[agent],'product-planning','SKILL.md');const before=fs.readFileSync(marker,'utf8');
    assert.throws(()=>install({agent,target,write:true}),/already exists/);assert.equal(fs.readFileSync(marker,'utf8'),before);
  }finally{fs.rmSync(target,{recursive:true,force:true});}
});
test('reject invalid agent and non-absolute or missing target',()=>{
  assert.throws(()=>install({agent:'buff',target:os.tmpdir()}),/agent must/);
  assert.throws(()=>install({agent:'codex',target:'relative'}),/absolute/);
  assert.throws(()=>install({agent:'codex',target:path.join(os.tmpdir(),'kit-missing-'+crypto.randomUUID())}),/existing/);
});
test('a conflict prevents partial writes for earlier skills',()=>{
  const target=fs.mkdtempSync(path.join(os.tmpdir(),'kit-conflict-'));
  try {const base=path.join(target,'.agents','skills');fs.mkdirSync(path.join(base,'release-operations'),{recursive:true});assert.throws(()=>install({agent:'codex',target,write:true}),/already exists/);assert.deepEqual(fs.readdirSync(base),['release-operations']);}finally{fs.rmSync(target,{recursive:true,force:true});}
});
