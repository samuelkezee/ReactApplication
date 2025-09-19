import React from "react";
import './Tools.css';
import AddNew from './AddNew';


class Tools extends React.Component {
    render()
    {
        const{children,onAction,labelValue}=this.props;
        return (
            <div>
                <div className="list-header">
                <select  value={labelValue} onChange={onAction} name="status">
                    <option value="all">All</option>
                    <option value="active">Active</option>
                    <option value="non active">Non Active</option>
                </select>
                
                </div>
                <AddNew />
                {children}
                <div className="list-footer">some info</div>
            </div>
        );
    }
}

export default Tools;
