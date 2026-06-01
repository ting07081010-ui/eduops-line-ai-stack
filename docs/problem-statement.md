# Problem Statement

## Who This Is For

- **Small tutoring schools** (6-30 students) without engineering teams
- **Individual teachers** who handle both teaching and parent communication
- **Small teaching teams** (2-5 teachers) who need standardized workflows
- **EdTech builders** looking for a privacy-first AI operations starting point

## The Problem

Small tutoring schools face a recurring operational burden:

### 1. Teacher Admin Overhead
After every class, teachers need to:
- Record what was taught and how the student performed
- Draft a parent-facing message summarizing the lesson
- Identify follow-up tasks (homework, materials, scheduling)

This takes 5-15 minutes per student per class. For a teacher with 20 students, that's 100-300 minutes of admin work per week.

### 2. Inconsistent Parent Communication
Without standardized templates:
- Some teachers write detailed updates, others write one-liners
- Tone varies wildly (too cold, too enthusiastic, sometimes blaming)
- Parents receive inconsistent information about their child's progress

### 3. Privacy Risks
When teachers manually compose messages:
- They might accidentally mention other students
- They might include real names in AI prompts
- They might over-promise results ("your child will definitely improve")
- There's no systematic review before sending

### 4. Lost Institutional Knowledge
Teacher observations exist only in:
- Individual chat histories (LINE, WhatsApp)
- Scattered notebooks or spreadsheets
- The teacher's memory

When a teacher leaves, all that knowledge walks out the door.

## The Solution

This repo provides an open-source AI operations toolkit that:

1. **Standardizes teacher input** — free-text → structured lesson records
2. **Generates parent messages** — consistent, professional, privacy-safe
3. **Checks every message** — privacy, over-promising, tone, other-student mentions
4. **Extracts follow-up tasks** — teacher, admin, and parent action items
5. **Tracks progress** — structured data that accumulates over time

## Why Open Source?

Most small schools can't afford commercial AI tools. This repo gives them:
- Reusable prompt templates they can customize
- Privacy-safe schemas for student data
- Eval frameworks to verify AI output quality
- Maintainer workflows for ongoing improvement

The goal is not to replace teachers, but to reduce their admin burden so they can focus on teaching.
