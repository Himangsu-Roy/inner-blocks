import { createRoot } from 'react-dom/client';

import './style.scss';
import Style from './Components/Common/Style';
import FrontEnd from './Components/Frontend/FrontEnd';

document.addEventListener('DOMContentLoaded', () => {
	const parentBlockEls = document.querySelectorAll('.wp-block-b-blocks-parent-block');
	parentBlockEls.forEach(parentBlockEl => {
		const innerContentEl = parentBlockEl.querySelector('div#getInnerBlockContent');

		let attributes = {};
		try {
			const raw = parentBlockEl.dataset.attributes;
			if (raw && raw !== 'undefined' && raw !== '') {
				attributes = JSON.parse(raw);
			}
		} catch (e) {
			// eslint-disable-next-line no-console
			console.warn('Parent Block: Invalid attributes JSON', e);
		}

		
		if (!innerContentEl) return;
		parentBlockEl.innerHTML = '';
		createRoot(parentBlockEl).render(<>
			<Style attributes={attributes} id={parentBlockEl.id} />

			<FrontEnd attributes={attributes} content={innerContentEl} />
		</>);

		parentBlockEl?.removeAttribute('data-attributes');
	});
});