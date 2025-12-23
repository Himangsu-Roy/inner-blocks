import { InnerBlocks, useBlockProps } from '@wordpress/block-editor';
import Style from '../Common/Style';
import { useSelect } from '@wordpress/data';
import { createBlock, parse } from '@wordpress/blocks';
import Settings from './Settings';
import { useEffect } from 'react';
import { useDispatch } from '@wordpress/data';

const Edit = props => {
	const { attributes, setAttributes, clientId } = props;
	const { replaceInnerBlocks } = useDispatch('core/block-editor');
	// const childBlocks = useSelect(
	// 	(select) => select('core/block-editor').getBlocks(clientId),
	// 	[clientId]
	// );

	const blocks = `<!-- wp:b-blocks/child-block {"background":"#a63939"} /-->

<!-- wp:b-blocks/child-block {"background":"#683535"} /-->

<!-- wp:b-blocks/container -->
<!-- wp:b-blocks/child-block {"background":"#764242"} /-->
<!-- /wp:b-blocks/container -->`;

	useEffect(() => {
		if (childBlocks.length < 0) {
			const newBlocks = parse(blocks).map(block => {
				return createBlock(block.name, block.attributes || {});
			});
	
			replaceInnerBlocks(clientId, newBlocks, true);
			
		}
	},[clientId])



	const blocks2 = `<!-- wp:b-blocks/child-block /--><!-- wp:b-blocks/child-block /-->`;



	useEffect(() => {
		const newBlocks = parse(blocks2).map(block => {
				return createBlock(block.name, block.attributes || {});
			});
	
			replaceInnerBlocks(clientId, newBlocks, false);
	},[])

	const childBlocks = useSelect(
		(select) => select('core/block-editor').getBlocks(clientId),
		[clientId]
	);

	console.log(childBlocks);

	return <>
		<div {...useBlockProps()}>
			<Style attributes={attributes} id={`block-${clientId}`} />
			{/* <Settings attributes={attributes} setAttributes={setAttributes} /> */}
			<div className='parentBlockContainer'>
				<div className='parentBlock'>(parent)</div>

				<InnerBlocks
					allowedBlocks={['b-blocks/child-block', "b-blocks/container", "b-blocks/row"]}
					template={[]}
					renderAppender={()=><InnerBlocks.ButtonBlockAppender />}
				/>
			</div>
		</div>
	</>;
}
export default Edit;

{/* <InnerBlocks.ButtonBlockAppender /> */}