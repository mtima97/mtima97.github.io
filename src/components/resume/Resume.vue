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
