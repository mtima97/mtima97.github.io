<script setup>
import ResumeHeader from '@/components/resume/ResumeHeader.vue'
import ResumeSummary from '@/components/resume/ResumeSummary.vue'
import ResumeContacts from '@/components/resume/ResumeContacts.vue'
import ResumeSkills from '@/components/resume/ResumeSkills.vue'
import ResumeLanguages from '@/components/resume/ResumeLanguages.vue'
import ResumeExperience from '@/components/resume/ResumeExperience.vue'
import ResumeEducation from '@/components/resume/ResumeEducation.vue'
import ResumeProjects from '@/components/resume/ResumeProjects.vue'
</script>

<template>
    <div id="resume">
        <ResumeHeader />
        <ResumeSummary />
        <ResumeContacts />
        <ResumeSkills />
        <ResumeLanguages />
        <ResumeExperience />
        <ResumeEducation />
        <ResumeProjects />
    </div>
</template>

<style scoped lang="scss">
#resume {
    :deep(.resume-section) {
        margin-bottom: 20px !important;
    }

    :deep(.resume-section-title) {
        margin: 0 0 10px;
        padding: 4px 0 6px !important;
        font-size: 17px !important;
        font-weight: 600;
        line-height: 1.3;
        break-after: avoid;
        page-break-after: avoid;
    }

    :deep(.resume-section-start) {
        break-inside: avoid;
        page-break-inside: avoid;
    }

    :deep(.resume-entry) {
        margin-bottom: 16px !important;
        break-inside: avoid;
        page-break-inside: avoid;
    }

    :deep(.resume-entry > p) {
        margin-bottom: 8px !important;
    }

    :deep(.resume-section-start > p:first-of-type) {
        margin-top: 0;
        margin-bottom: 8px;
    }
}
</style>
