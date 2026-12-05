import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {metadata,localLinkErrors,validate,anchors,requiredSkills,filesIn} from './validate.mjs';
import {fileURLToPath} from 'node:url';
const good='---\nname: qa-testing\ndescription: "Run risk-based QA: include boundaries."\nlicense: MIT\n---\n\n# QA\nDo the work.';
test('valid portable metadata and meaningful body',()=>assert.deepEqual(metadata(good).errors,[]));
test('canonical catalog exposes exactly nine skills with self-contained mode references',()=>{
  const root=fileURLToPath(new URL('..',import.meta.url));
  const manifests=filesIn(path.join(root,'skills')).filter(file=>path.basename(file)==='SKILL.md');
  assert.equal(requiredSkills.length,9);
  assert.deepEqual(manifests.map(file=>path.basename(path.dirname(file))).sort(),[...requiredSkills].sort());
  for(const [skill,refs] of Object.entries({
    'product-planning':['requirements-workflow.md','requirements-guide.md','architecture-workflow.md','architecture-guide.md'],
    'fullstack-development':['frontend/workflow.md','frontend/references/guide.md','frontend/references/engineering-guide.md','frontend/references/visual-direction.md','backend/workflow.md','backend/references/guide.md'],
    'quality-assurance':['audit/workflow.md','audit/references/guide.md','testing/workflow.md','testing/references/guide.md','accessibility/workflow.md','accessibility/references/guide.md'],
  }))for(const ref of refs)assert.ok(fs.existsSync(path.join(root,'skills',skill,'references',ref)),`${skill}: ${ref}`);
  assert.ok(fs.existsSync(path.join(root,'references','adaptive-effort.md')));
  assert.ok(fs.existsSync(path.join(root,'references','presets','lazy-genius.md')));
});
test('reject malformed, missing, duplicate and unsupported metadata',()=>{
  for(const input of [good.replace('name: qa-testing','name: Bad_Name'),good.replace('description: "Run risk-based QA: include boundaries."','description: ""'),good.replace('license: MIT','name: qa-testing'),good.replace('license: MIT','unknown: value'),good.replace('---\nname','name'),good.replace('description: "Run risk-based QA: include boundaries."','description: [broken')])assert.ok(metadata(input).errors.length);
});
test('reject length overflow and empty instructions',()=>{assert.ok(metadata(good.replace('qa-testing','a'.repeat(65))).errors.length);assert.ok(metadata(good.replace('Run risk-based QA: include boundaries.','x'.repeat(1025))).errors.length);assert.ok(metadata(good.split('\n\n')[0]+'\n').errors.length);});
test('relative, reference, fragment and code links resolve correctly',()=>{
  const root=fs.mkdtempSync(path.join(os.tmpdir(),'kit-links-'));
  try {
    fs.writeFileSync(path.join(root,'target.md'),'# Good heading\n# Good heading\n');
    const file=path.join(root,'README.md');
    fs.writeFileSync(file,'[inline](target.md#good-heading)\n[ref][a]\n[a]: target.md#good-heading-1\n`[ignore](missing.md)`\n```md\n[ignore](missing.md)\n```\n[external](https://example.org/no-check)');
    assert.deepEqual(localLinkErrors(file,root),[]);
    fs.appendFileSync(file,'\n[bad](missing.md)\n[bad anchor](target.md#absent)\n[escape](../outside.md)\n[undefined][nope]');
    const errors=localLinkErrors(file,root);assert.equal(errors.length,4);assert.ok(errors.some(e=>e.includes('heading')));assert.ok(errors.some(e=>e.includes('escapes')));
  } finally {fs.rmSync(root,{recursive:true,force:true});}
});
test('heading slugs retain inline code names',()=>assert.ok(anchors('# Use `config` now').has('use-config-now')));
test('empty repository detects missing skills and docs',()=>{
  const root=fs.mkdtempSync(path.join(os.tmpdir(),'kit-empty-'));
  try {const r=validate(root);assert.ok(r.errors.some(e=>e==='missing skill product-planning'));assert.ok(r.errors.some(e=>e==='missing required document README.md'));}finally{fs.rmSync(root,{recursive:true,force:true});}
});
