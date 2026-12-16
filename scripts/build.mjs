import { existsSync, readFileSync, writeFileSync } from 'node:fs';

const skill = 'skills/add-fingerly/SKILL.md';
const answer = await fetch('https://fingerly.io/.well-known/agent-skills/fingerly/SKILL.md');
if (!answer.ok) throw new Error(`the skill was answered ${answer.status}`);
writeFileSync(skill, (await answer.text()).replace(/^name: fingerly$/m, 'name: add-fingerly'));

const { extensions, keywords } = JSON.parse(readFileSync('plugin.json', 'utf8'));
JSON.parse(readFileSync('mcp.json', 'utf8'));
const { interface: shown, review } = extensions['com.openai'];
const problems = [];
const atMost = (name, text, limit) => text.length > limit && problems.push(`${name} is ${text.length} characters, over ${limit}`);
atMost('displayName', shown.displayName, 30);
atMost('shortDescription', shown.shortDescription, 30);
atMost('longDescription', shown.longDescription, 4000);
shown.defaultPrompt.forEach((prompt) => atMost('a default prompt', prompt, 128));
if (shown.defaultPrompt.length > 3) problems.push('more than three default prompts');
if (keywords.length > 25) problems.push('more than 25 keywords');
if (review.test_cases.positive.length !== 5 || review.test_cases.negative.length !== 3) problems.push('review needs five positive and three negative cases');
if (!/^https:\/\//.test(review.demo_recording_url ?? '')) problems.push('review needs the link to the recording');
for (const path of [shown.logo, shown.composerIcon]) if (!existsSync(path)) problems.push(`${path} is missing`);
if (!/^name: add-fingerly$/m.test(readFileSync(skill, 'utf8'))) problems.push('the skill has the wrong name');
if (problems.length) throw new Error(problems.join('\n'));
