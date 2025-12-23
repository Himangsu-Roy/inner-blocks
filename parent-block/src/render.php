<?php
$id = wp_unique_id( 'bBlocksParentBlock-' );
?>
 <div <?php echo get_block_wrapper_attributes(); ?> id='<?php echo esc_attr( $id ); ?>' data-attributes='<?php echo esc_attr( wp_json_encode( $attributes ) ); ?>'>
 
 <div id='getInnerBlockContent'>
   <?php echo $content; ?>
 </div>
</div>