const Style = ({ attributes, id }) => {

	const mainSl = `#${id}`;
	const blockSl = `${mainSl} .bBlocksBlockName`;

	return <style dangerouslySetInnerHTML={{
		__html: `
	`}} />;
}
export default Style;