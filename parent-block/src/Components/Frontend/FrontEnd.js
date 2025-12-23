import { useEffect, useRef } from "react";

const FrontEnd = ({ attributes, content }) => {
	const containerRef = useRef(null);
	useEffect(() => { 
		const el = containerRef.current;
		if (!el || !content) return;
			el.innerHTML = content.innerHTML;
			document.dispatchEvent(new Event('bPlugins:child:loaded'));
	},[content,containerRef])

	return <div>
				Lorem ipsum, dolor sit amet consectetur adipisicing elit. Dolore laudantium aperiam hic deserunt modi tempora eligendi, aut fuga dicta sequi atque, sunt voluptas iusto sit et numquam qui pariatur molestiae!
		<div ref={containerRef}/>
	</div>
}
export default FrontEnd;