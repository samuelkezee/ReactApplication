import React from "react";
//import ListItem from "./ListItem";
import Tools from "../Components/Tools";
import SimpleList from "../Components/SimpleList";




class Homepage extends React.Component{

    constructor(props){
        super(props);

        this.state={
            data:[],
            activeState:'all'
        };
    }

    componentDidMount(){
       console.log('componentDidMount');
       fetch('/data.json')
       .then((data)=>data.json())
       .then((data)=>{
        this.setState({data:data});
       });
    }

    componentDidUpdate(){
        console.log('componentDidUpdate');
    }

    onListChange=(evt)=>{
        const value=evt.target.value;
        this.setState({
            activeState:value
        })
        
    }
    handleDelete=(item)=>{
        console.log("delete clicked",item);
        const newList= this.state.data.filter((element)=>element.id !==item.id);

        this.setState({data:newList});

    }
    handleLabelClick=(status)=>{
        this.setState({
            activeState:status
        })
    };
    render()
    {
        const{data, activeState}=this.state;
        

        const newList=data.filter((item)=>{
            if(activeState==='all'){
                return true;
            }
            if (activeState==='active'){
                return item.isActive===true;
            }
            if(activeState==='non active'){
                return item.isActive===false
            }
            return false
        });
        return(
           <Tools labelValue={activeState} onAction={this.onListChange}>
            <SimpleList data={newList} onAction={this.handleDelete} onLabelClick={this.handleLabelClick}/>
           </Tools>
        );
            
    }
}

export default Homepage;
