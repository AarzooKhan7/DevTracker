import { useState } from 'react'
import { createFileRoute } from '@tanstack/react-router'
import type { NavTab } from '#/types/tracker'
import { useTrackerStore } from '#/hooks/useTrackerStore'
import { AppShell } from '#/components/AppShell'
import { PlaybookView } from '#/components/PlaybookView'
import { SyllabusView } from '#/components/SyllabusView'
import { DailyTrackerView } from '#/components/DailyTrackerView'
import { DashboardView } from '#/components/DashboardView'

export const Route = createFileRoute('/')({ component: DevTrackApp })

function DevTrackApp() {
  const [activeTab, setActiveTab] = useState<NavTab>('tracker')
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
    toggleSyllabusTopic,
    toggleProject1Live,
    toggleProject2Live,
    toggleDarkMode,
    exportProgressJson,
    importProgressJson,
    resetProgress,
  } = useTrackerStore()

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
    >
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
        />
      )}
      {activeTab === 'dashboard' && (
        <DashboardView
          state={state}
          getDayProgress={getDayProgress}
          onUpdateDsaProblem={updateDsaProblem}
          onToggleProject1={toggleProject1Live}
          onToggleProject2={toggleProject2Live}
          onExportJson={exportProgressJson}
          onImportJson={importProgressJson}
          onResetProgress={resetProgress}
        />
      )}
      {activeTab === 'playbook' && <PlaybookView />}
      {activeTab === 'syllabus' && (
        <SyllabusView
          completedTopicIds={state.completedSyllabusTopicIds}
          onToggleTopic={toggleSyllabusTopic}
        />
      )}
    </AppShell>
  )
}
