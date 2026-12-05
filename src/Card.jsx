import profilePic from './assets/Ali_Mari.jpeg'

function Card() {
    return(
        <div className="card">
            <img className="card-image" src={profilePic} alt="profile picture" width ="200" height = "200"></img>
            <h2 className="card-title">Ali Mari</h2>
            <p className="card-text">Welcome to my Library Management System</p>
        </div>
    );

}

export default Card