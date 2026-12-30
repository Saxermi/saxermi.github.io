---
title: 'StudyTracker: Digitising My Study Workflow'
description: A local-first study planner and time tracker for coursework, exam preparation and projects, developed through an ongoing collaboration with AI.
pubDate: 2026-12-31
period: December 2026 – ongoing
category: Software development
methods: [Python, JavaScript, HTML, CSS, JSON]
tags: [Open source, Productivity, Education, AI-assisted development]
repository: https://github.com/Saxermi/study_tracker
---

## Motivation

Studying Computational Science and Engineering involves quite a variety of work: attending lectures, solving mathematical exercises, implementing numerical methods, working on programming assignments and preparing for exams. For me, keeping track of this work is not just a matter of maintaining a list of deadlines. I also want to know where my time actually goes, how much work remains, which topics I have already revisited and whether my original estimates were realistic.

I first developed my study system during my Bachelor's degree. Over the years, I repeatedly tried to digitise it using various productivity and study applications, but I was never entirely satisfied with the results. In the end, the simplest solution was usually to write my to-dos on Post-it notes and keep a separate record of the time I had spent studying. Some applications were good at organising tasks, others at tracking time, but none quite matched the way I worked.

StudyTracker grew out of this frustration. Rather than learning another productivity system, I wanted to build a tool around the way I already study. It is a free, open-source, local-first web application that I use for my own studies.

## From paper notes to an exam preparation workspace

In particular, during exam preparation, I organised exercises on Post-it notes, grouped by subject and lecture week. I would select exercises more or less at random, transfer them to a separate daily note, and cross them out once I had finished. It was a relatively simple system, and it worked well for me. Keeping track of multiple rounds of revision was occasionally cumbersome, but the larger limitation was portability. I do not always study in the same place, and I wanted to be able to take my workflow with me rather than depend on a collection of physical notes.

The digital Study Wall recreates this workflow. Exercises are grouped by subject and their original lecture week or exercise sheet. I can select a number of exercises from different subjects, add them to a daily note, and track which ones I have practised.

By default, the wall only displays the exercise numbers, rather than the titles. This is deliberate: when selecting an exercise, I do not want to subconsciously favour topics that I already find comfortable. The detailed titles remain available when I open an exercise.

![Study Wall showing numbered exercises grouped by week and a daily note](/images/studytracker/study-wall.png)

_The Study Wall, inspired by my previous paper-based approach to exam preparation._

The exam preparation workspace is also separate from ordinary semester work. Completing an assignment during the semester does not mean I never need to revisit it. I can therefore repeat exercises, record multiple attempts and compare them without losing the completion status or history of the original coursework.

An exercise can take several hours, so the application allows me to interrupt a session, leave a note about where to resume, and continue later. This is particularly useful for longer numerical programming assignments that do not fit neatly into a single study block.

## Understanding where my time goes

A central motivation for the project is to make my study time more transparent. Two completed exercises may represent twenty minutes and four hours of work respectively. A simple to-do list cannot capture that difference.

StudyTracker records actual focus time against individual tasks or subjects, tracks breaks separately, and allows me to compare the time I estimated with the time I actually spent. The dashboard provides a view of recent sessions, weekly goals and time spent across subjects. This helps me identify whether I have been spending more time on one course than intended and adjust my priorities accordingly.

![Dashboard showing the focus timer, weekly goal, recent sessions and time by subject](/images/studytracker/overview.png)

_The semester overview combines task management and time tracking in one place._

The application also provides a separate progress view for exam preparation. The idea is to distinguish time invested, exercises practised and the quality of an attempt. These are related but not interchangeable measures. Spending a long time on an exercise does not necessarily mean I have understood it, just as marking it as practised does not necessarily imply that I solved it independently.

![Insights showing focus hours per subject and the number of practised exercises](/images/studytracker/time-insights.png)

_The Insights view makes it possible to see how study time and practice progress are distributed across courses._

## Planning the exam period

I previously planned my exam periods manually by marking days for different subjects and setting a few milestones. StudyTracker now includes a calendar specifically for this purpose. I can assign colour-coded study blocks to a day, mark entire days off, define subject-specific milestones, and see exams and deadlines alongside my plan. The calendar can also be exported as a printable PDF.

I prefer to keep this planning flexible. The objective is not to construct an algorithm that tells me exactly what to study at every minute of the day, but to provide an overview that I can easily adjust when reality differs from the plan.

![Exam planner with colour-coded study blocks, free days, exams and milestones](/images/studytracker/exam-planner.png)

_The exam-period calendar. All screenshots in this article show a synthetic demonstration profile, not my personal study data._

The application also supports a project mode. For a larger deliverable, I can divide the work into suggested work blocks and independently completable to-dos. If I finish a block ahead of schedule, I can immediately start a task from the next one. Project completion is intentionally separate from exam practice and its assessments.

## Implementation and privacy

StudyTracker is a browser-based application with a lightweight Python backend and a JavaScript frontend. Study records are stored in local JSON files, with an optional data directory in a private synchronised folder such as Polybox or Nextcloud. It does not require a database server, a subscription or an external account for normal local use.

The application includes optional prompts for importing tasks, planning projects and reviewing exercise attempts with an AI assistant. The workflow is based on copy-and-paste JSON; StudyTracker itself does not require an AI API. This allows me to decide when AI is useful and what information I want to send to it.

The repository contains documentation and synthetic demo data, making it possible to explore the application without using real study records. The design, workflows and data format remain subject to change as the software develops.

## Development with AI

The development process itself is perhaps one of the most interesting aspects of the project. Although I have a background in programming, the vast majority of the code for StudyTracker was written by ChatGPT and Codex. My own contribution has primarily consisted of defining the requirements, deciding how the application should work, testing it in my daily life, identifying bugs and directing their fixes. I have written comparatively little of the implementation myself.

Rather than attempting to design a perfect application in advance, I use it and continuously improve it. Almost every day, I discover another bug, an awkward interaction or a small feature that would make my workflow more convenient. Sometimes a change is as simple as making a button accessible from another view; other times it means rethinking an entire part of the application. Codex can implement changes while I continue studying, and I then test the result against the workflow that motivated the change.

StudyTracker is consequently an ongoing project and not a finished product. Its development is driven by actual use, particularly during my current exam preparation. An important distinction for me is that the software should make studying easier without becoming another task that takes time away from studying.

## Repository

The source code, installation instructions and demo profile are available on GitHub. You are welcome to try the application, open an issue, suggest improvements, submit a pull request or fork it for your own workflow.

**[StudyTracker on GitHub](https://github.com/Saxermi/study_tracker)**
