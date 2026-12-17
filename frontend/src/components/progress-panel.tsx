import { InstallState, Mode } from '../hooks/use-installer'

interface ProgressPanelProps {
	mode: Mode
	progress: number
	progressLabel: string
	installState: InstallState
}

export function ProgressPanel(props: ProgressPanelProps) {
	const { progress } = props

	return (
		<div className='progress'>
			<div className='progress-meta'>
				<span className='progress-label'>Update progress</span>
				<span className='progress-pct'>{progress}%</span>
			</div>
			<div className='progress-track'>
				<div className='progress-fill' style={{ width: `${progress}%` }} />
			</div>
		</div>
	)
}
