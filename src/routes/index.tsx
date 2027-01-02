import { useMemo, useState } from 'react'
import { createFileRoute } from '@tanstack/react-router'
import type { NavTab } from '#/types/tracker'
import { useTrackerStore } from '#/hooks/useTrackerStore'
import { useSyllabusStore } from '#/hooks/useSyllabusStore'
import { ALL_ROADMAP_DAYS } from '#/data/roadmapData'
import type { PendingReminderItem } from '#/utils/dayProgressHelpers'
import {
  getPendingTaskReminders,
  getSequentialLockState,
} from '#/utils/dayProgressHelpers'
import { AppShell } from '#/components/AppShell'
import { CareerBlueprintView } from '#/components/CareerBlueprintView'
import { TechStackLadderView } from '#/components/TechStackLadderView'
import { HiringPlaybookView } from '#/components/HiringPlaybookView'
import { PillarsProjectsView } from '#/components/PillarsProjectsView'
import type { ReminderJumpTarget } from '#/components/DailyTrackerView'
import { DailyTrackerView } from '#/components/DailyTrackerView'
import { DashboardView } from '#/components/DashboardView'
import { MasterSyllabusView } from '#/components/MasterSyllabusView'
import { RoadmapView } from '#/components/RoadmapView'
import { ProjectsView } from '#/components/ProjectsView'
import { ResumeBuilderView } from '#/components/ResumeBuilderView'
import { PersonalGoalsView } from '#/components/PersonalGoalsView'

export const Route = createFileRoute('/')({ component: DevTrackApp })

function DevTrackApp() {
  const [activeTab, setActiveTab] = useState<NavTab>('tracker')
  const [jumpTarget, setJumpTarget] = useState<ReminderJumpTarget | null>(null)
  const {
    state,
    getDayProgress,
    toggleDayTask,
    updateDayProgress,
    addCustomDayTask,
    deleteCustomDayTask,
    addDsaProblem,
    updateDsaProblem,
    deleteDsaProblem,
    toggleProject1Live,
    toggleProject2Live,
    toggleDarkMode,
    setTimerDurationMins,
    togglePortalReady,
    setLockedFlagship,
    toggleStrictSequentialMode,
    exportProgressJson,
    importProgressJson,
    resetProgress,
  } = useTrackerStore()

  const { progress: syllabusProgress, toggleTopic: toggleSyllabusTopic } =
    useSyllabusStore()

  const lockState = useMemo(
    () =>
      getSequentialLockState(
        ALL_ROADMAP_DAYS,
        getDayProgress,
        syllabusProgress,
        state.strictSequentialMode,
      ),
    [getDayProgress, syllabusProgress, state.strictSequentialMode],
  )

  const pendingReminders = useMemo(
    () =>
      getPendingTaskReminders(
        ALL_ROADMAP_DAYS,
        getDayProgress,
        syllabusProgress,
        lockState.currentActiveDay.dayNumber,
      ),
    [getDayProgress, syllabusProgress, lockState.currentActiveDay.dayNumber],
  )

  const handleSelectReminder = (item: PendingReminderItem) => {
    setActiveTab('tracker')
    setJumpTarget({
      dayNumber: item.dayNumber,
      sectionKey: item.sectionKey,
      nonce: Date.now(),
    })
  }

  const projectsLiveCount =
    Number(state.project1Live) + Number(state.project2Live)

  return (
    <AppShell
      activeTab={activeTab}
      onSelectTab={setActiveTab}
      darkMode={state.darkMode}
      onToggleDarkMode={toggleDarkMode}
      onExportJson={exportProgressJson}
      onImportJson={importProgressJson}
      projectsLiveCount={projectsLiveCount}
      pendingReminders={pendingReminders}
      onSelectReminder={handleSelectReminder}
    >
      <div key={activeTab} className="animate-fade-slide-in">
        {activeTab === 'tracker' && (
          <DailyTrackerView
            getDayProgress={getDayProgress}
            onToggleTask={toggleDayTask}
            onUpdateDayProgress={updateDayProgress}
            onAddCustomTask={addCustomDayTask}
            onDeleteCustomTask={deleteCustomDayTask}
            dsaLog={state.dsaLog}
            onAddDsaProblem={addDsaProblem}
            onDeleteDsaProblem={deleteDsaProblem}
            timerDurationMins={state.timerDurationMins}
            onChangeTimerDuration={setTimerDurationMins}
            syllabusProgress={syllabusProgress}
            onToggleSyllabusTopic={toggleSyllabusTopic}
            lockState={lockState}
            strictSequentialMode={state.strictSequentialMode}
            jumpTarget={jumpTarget}
          />
        )}
        {activeTab === 'dashboard' && (
          <DashboardView
            state={state}
            getDayProgress={getDayProgress}
            syllabusProgress={syllabusProgress}
            onUpdateDsaProblem={updateDsaProblem}
            onToggleProject1={toggleProject1Live}
            onToggleProject2={toggleProject2Live}
            onExportJson={exportProgressJson}
            onImportJson={importProgressJson}
            onResetProgress={resetProgress}
            strictSequentialMode={state.strictSequentialMode}
            onToggleStrictSequentialMode={toggleStrictSequentialMode}
          />
        )}
        {activeTab === 'syllabus' && <MasterSyllabusView />}
        {activeTab === 'roadmap' && (
          <RoadmapView
            getDayProgress={getDayProgress}
            syllabusProgress={syllabusProgress}
            onToggleSyllabusTopic={toggleSyllabusTopic}
            lockState={lockState}
            onResumeDay={(dayNumber) => {
              setActiveTab('tracker')
              setJumpTarget({
                dayNumber,
                nonce: Date.now(),
              })
            }}
          />
        )}
        {activeTab === 'projects' && <ProjectsView />}
        {activeTab === 'resume' && <ResumeBuilderView />}
        {activeTab === 'blueprint' && <CareerBlueprintView />}
        {activeTab === 'ladder' && <TechStackLadderView />}
        {activeTab === 'hiring' && (
          <HiringPlaybookView
            portalReadyIds={state.portalReadyIds}
            onTogglePortalReady={togglePortalReady}
          />
        )}
        {activeTab === 'pillars' && (
          <PillarsProjectsView
            lockedFlagshipId={state.lockedFlagshipId}
            onSelectFlagship={setLockedFlagship}
          />
        )}
        {activeTab === 'personal' && <PersonalGoalsView />}
      </div>
    </AppShell>
  )
}
