import './App.css'

function App() {
  return (
    <div className="container">
      <div className="left">
        <div className="left-inner">
          <img src="images/1.jpg" className="profilepic" alt="profile" />
          <div className="profilename">Profile Name</div>
        </div>
      </div>

      <div className="right">
        <div className="center">
          Center aligned
        </div>
        <div className="topcenter">
          Top center aligned
        </div>

        <div className="bottomrow">
          <div className="topleft">
            Top left
          </div>
          <div className="bottom">
            Bottom
          </div>
          <div className="bottomright">
            Bottom right
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
