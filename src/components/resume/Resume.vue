<script setup>
import ResumeHeader from '@/components/resume/ResumeHeader.vue'
import ResumeContacts from '@/components/resume/ResumeContacts.vue'
import ResumeSummary from '@/components/resume/ResumeSummary.vue'
import ResumeExperience from '@/components/resume/ResumeExperience.vue'
import ResumeSkills from '@/components/resume/ResumeSkills.vue'
import ResumeProjects from '@/components/resume/ResumeProjects.vue'
import ResumeEducation from '@/components/resume/ResumeEducation.vue'
import ResumeLanguages from '@/components/resume/ResumeLanguages.vue'
</script>

<template>
    <div id="resume" class="resume">
        <ResumeHeader />
        <ResumeContacts />
        <ResumeSummary />
        <ResumeExperience />
        <ResumeSkills />
        <ResumeProjects />
        <ResumeEducation />
        <ResumeLanguages />
    </div>
</template>

<style lang="scss">
.resume {
    --resume-accent: #245269;
    --resume-muted: #666;
    --resume-border: #d3dce1;
    --resume-surface: #f7f9fa;

    &__section {
        margin-bottom: 20px;
    }

    &__section-title {
        padding: 4px 0 6px;
        margin: 0 0 10px;
        border-bottom: 1px solid var(--resume-accent);
        color: var(--resume-accent);
        font-size: 17px;
        font-weight: 600;
        line-height: 1.3;
        break-after: avoid;
        page-break-after: avoid;
    }

    &__header,
    &__section-lead {
        break-inside: avoid;
        page-break-inside: avoid;
    }

    &__entry {
        margin-bottom: 16px;
        break-inside: avoid;
        page-break-inside: avoid;
    }

    &__entry > p {
        margin: 0 0 8px;
    }

    &__entry-title {
        font-size: 15px;
        line-height: 1.35;
    }

    &__entry-meta {
        color: var(--resume-muted);
        font-size: 12px;
        line-height: 1.4;
    }

    &__list {
        list-style-type: disc;
        margin: 0;
        padding-left: 20px;
    }

    &__list li {
        padding: 3px 0 3px 2px;
        font-size: 14px;
        line-height: 1.45;
    }

    a {
        color: var(--resume-accent);
    }

    &__summary-text {
        margin: 0 0 8px;
    }

    &__salary {
        margin: 0;
    }

    &__fallback {
        padding: 4px 0;
        color: var(--resume-muted);
        font-size: 12px;
    }
}
</style>
