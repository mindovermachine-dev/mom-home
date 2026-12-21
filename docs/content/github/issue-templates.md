---
title: Profile and project issue forms
description: Request directory entries through GitHub issue forms.
---

To propose a directory entry, choose **Profile directory entry** or **Project
directory entry** when opening a GitHub issue. Submitting the form does not
publish the entry. The issue can be assigned to Copilot for an implementation
and a pull request; a person should review the result before publication.
The committed Markdown or MDX file is the source of truth.

## Profile form

Supply a full name, GitHub handle, short bio and square image. The handle is
used for both the profile filename and image basename. The body, LinkedIn,
website and rewrite preference are optional. The profile entry skill maps these
answers to frontmatter, preserves the requested rewrite intent and validates
the image and URLs. See the profile content reference for an example entry.

## Project form

Supply the title, summary, body and publication intent. The form also accepts
status, date, image, tags, Slack, repositories, references, leads and
contributors. The implementation skill requires an explicit publication date,
even though the form currently marks that input optional: supply one to avoid a
clarification request. Participant IDs must refer to existing profiles and
cannot be both lead and contributor.

For example, enter one repository per line as `owner/name`, and one reference
per line as `Name | /relative/path/` or `Name | https://example.com/`. Choose
whether the AI may rewrite the body; assigning an issue does not itself grant
permission to rewrite. The project reference shows the resulting frontmatter.

## Implementation files

- Issue forms: `.github/ISSUE_TEMPLATE/profile.yml` and
  `.github/ISSUE_TEMPLATE/project.yml`.
- Agent procedures and full field mappings: `.github/skills/profile-entry/SKILL.md`
  and `.github/skills/project-entry/SKILL.md`.
- Schemas and project validation: `astro/src/content.config.ts` and
  `astro/src/utils/project-validation.ts`.
- Issue clarification workflow: `.github/workflows/review-issue.md`.
