import { InnerBlocks } from '@wordpress/block-editor';
const ParentBlock = (props) => {

const isValid=false

  document.getElementById("paren");
  return (
    <div id="paren">
      {isValid && <div>Lorem, ipsum dolor.</div>}
      Lorem ipsum dolor sit amet consectetur adipisicing elit. Dignissimos consequuntur iste, alias animi corporis itaque ex incidunt, eos necessitatibus libero velit, est ipsa? Voluptatibus natus mollitia dolore et in sint.
    </div>
  );
};

export default ParentBlock;