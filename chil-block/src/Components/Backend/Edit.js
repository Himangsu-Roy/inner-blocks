import { InspectorControls, useBlockProps } from '@wordpress/block-editor';
import { RangeControl } from '@wordpress/components';
import { PanelBody } from '@wordpress/components';
import { useEffect, useState } from 'react';
import Settings from './Settings';


// import Style from '../Common/Style';

const Edit = props => {
	const { attributes, setAttributes, clientId } = props;
	const [rangeValue, setRangeValue] = useState();
	const { background } = attributes;


	useEffect(() => { 
		window.dispatchEvent(new CustomEvent("dataEven", {
			detail: {
				data:rangeValue
			},
			rangeValue
		}));
	}, [rangeValue]);


	useEffect(() => {

		window.addEventListener('dataEven', (e) => {
			console.log(e.detail.data);
		})

	}, []);


	useEffect(() => { 
		const customEvent = new CustomEvent('rangeValueChanged', {
			detail: {
				rangeValue: rangeValue
			}
		})
		window.dispatchEvent(customEvent)
	}, [rangeValue]);

	useEffect(() => { 

		window.addEventListener('rangeValueChanged', (e) => { 
			console.log(e.detail);
		})

	},[])

	return <>

		<div {...useBlockProps()}>
			{/* <Style attributes={attributes} id={`block-${clientId}`} /> */}
			<Settings attributes={attributes} setAttributes={setAttributes} />
			<InspectorControls>
				<PanelBody>
					<RangeControl label='Range Control' value={rangeValue} onChange={val=>setRangeValue(val)} />
				</PanelBody>
			</InspectorControls>
			<div>
				<div className='childBlock'>(child)</div>
				<div style={{ backgroundColor: background }}>
				Lorem ipsum dolor sit amet, consectetur adipisicing elit. Nihil ullam molestiae, dolorem voluptate assumenda illo minus eaque repellendus est officiis sapiente odit explicabo saepe nemo, aspernatur excepturi, ut maxime impedit.
			</div>
			</div>
		</div>
	</>;
}
export default Edit;