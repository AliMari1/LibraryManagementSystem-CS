import ProfilePic from './assets/SunSet.png'
function Card(){
    return(
        <div className="card">
            <img className="cardImage"src={ProfilePic}alt="Profile Picture">
            
            </img>
            <h2 className="cardTitle">Ali Mari</h2>
            <p className="cardText">Welcome to my first react project!</p>
        </div>
    );
}

export default Card