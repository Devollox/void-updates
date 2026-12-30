import './App.css'
import { ProgressPanel } from './components/progress-panel'
import { useInstaller } from './hooks/use-installer'

function App() {
	const state = useInstaller()

	return (
		<div className='app'>
			<div className='app-body'>
				<div className='app-content'>
					<div className='updater-page'>
						<div className='page-heading'>
							<h1>Updating Void Presence</h1>
							<p>{state.progressLabel}</p>
						</div>

						<ProgressPanel
							mode={state.mode}
							progress={state.progress}
							progressLabel={state.progressLabel}
							installState={state.installState}
						/>
					</div>
				</div>
			</div>
		</div>
	)
}

export default App
