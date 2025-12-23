import { createRoot } from 'react-dom/client';

import './style.scss';
import Style from './Components/Common/Style';
import FrontEnd from './Components/Frontend/FrontEnd';

document.addEventListener('bPlugins:child:loaded', () => {
	const childBlockEls = document.querySelectorAll('.wp-block-b-blocks-child-block[data-attributes]');
	childBlockEls.forEach(childBlockEl => {
		const attributes = JSON.parse(childBlockEl.dataset.attributes);
		createRoot(childBlockEl).render(<>
			<Style attributes={attributes} id={childBlockEl.id} />

			<FrontEnd attributes={attributes} />
		</>);

		childBlockEl?.removeAttribute('data-attributes');
	});
});