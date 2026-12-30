import { WindowMinimise } from '../../wailsjs/runtime/runtime'

interface HeaderProps {
	statusLabel: string
	statusDotClass: string
}

export function Header({ statusLabel, statusDotClass }: HeaderProps) {
	return (
		<div className='titlebar'>
			<div className='titlebar-brand'>
				<span className='titlebar-avatar'>VP</span>
				<span className='titlebar-name'>Void Presence</span>
				<span className='titlebar-crumb'>/ Updater</span>
				<span className='titlebar-status'>
					<span className={statusDotClass} />
					<span>{statusLabel}</span>
				</span>
			</div>

			<div className='titlebar-buttons'>
				<button
					className='titlebar-btn'
					onClick={() => WindowMinimise()}
					title='Minimize'
					type='button'
					aria-label='Minimize'
				>
					<svg
						width='14'
						height='14'
						viewBox='0 0 24 24'
						fill='none'
						stroke='currentColor'
						strokeWidth='1'
						strokeLinecap='round'
						strokeLinejoin='round'
					>
						<path d='M5 12h14' />
					</svg>
				</button>
			</div>
		</div>
	)
}
