import React from 'react';
import Label from './Label';
import './ListItem.css';

function ListItem(props) {
const{
    title, 
    descr,
    onDelete,
    onLabelClick}=props;
    return (
        <div className="list-item">
  <hr />
  <div className="list-title"><h4>{title}</h4><label onClick={onDelete}>Delete</label></div> 
  <div className="list-descr">{descr}</div>
  <div className="list-label">
            <Label onAction={onLabelClick} isActive={props.isActive} />

          </div>
          <hr /> 
</div>
    );
}

export default ListItem;
