import React from "react";
import Header from "../Components/Header";
import HomePage from "./HomePage";
import DummyPage from "./DummyPage";

class MyApp extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      currentMenu: "home",
    };
  }

  handleMenuSelect = (menu) => {
    console.log(menu);
    this.setState({
      currentMenu: menu,
    });
  };

  getPage = () => {
    const { currentMenu } = this.state;

    switch (currentMenu) {
      case "home":
        return <HomePage />;
      case "dummy":
        return <DummyPage />;
      default:
        return <div>Page Not Found</div>;
    }
  };

  render() {
    return (
      <div className="app">
        <Header OnMenuSelect={this.handleMenuSelect} />
        <div className="app-body">{this.getPage()}</div>
        <div className="app-footer">Copyright @ 2024 code Malayalam</div>
      </div>
    );
  }
}

export default MyApp;
