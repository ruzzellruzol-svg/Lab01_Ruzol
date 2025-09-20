import React, { Component } from 'react';
import './ContentRating.css';

class ContentRating extends Component {
  constructor() {
    super();

    this.state = {
      likes: 0,
      dislikes: 0,
      handleLike: () => {
        this.setState((prevState) => ({
          likes: prevState.likes + 1
        }));
      },
      
      handleDislike: () => {
        this.setState((prevState) => ({
          dislikes: prevState.dislikes + 1
        }));
      }
    };
  }
  render() {
    return (
     <>
     <div className='content-rating'>
      <h1>KPop Demon Hunters</h1>
      <p>
          The film opens with a legend about demons preying on humans and feeding their souls to the demon king, Gwi-Ma. To combat this, a trio of women known as the Hunters emerges in each generation, using their singing voices to create a magical shield called the Honmoon. The ultimate goal is to perfect the Golden Honmoon, a permanent barrier to banish demons forever.
In the present day, the latest incarnation of the Hunters is the K-pop girl group Huntr/x. Rumi, the lead vocalist, struggles with her identity as she is half-demon, a secret kept by her mentor, Celine. As the group prepares for a major performance, they face unexpected threats, including discovering that their flight attendants are demons while en route to a concert. They fight off these demons midair, showcasing their combat skills alongside their musical talents.
Meanwhile, in the demon realm, Gwi-Ma grows frustrated with his minions' failures to capture human souls. Jinu, a former human and one of Gwi-Ma's oldest demons, proposes forming a rival boy band called the Saja Boys. This band aims to enchant human fans and weaken the Honmoon, allowing Gwi-Ma to return and wreak havoc on the human world.
      </p>
      <div className='rating-buttons'>
        <button className="like-button" onClick={this.state.handleLike}>
          Like ({this.state.likes})
        </button>
        <button className="dislike-button" onClick={this.state.handleDislike}>
          Dislike ({this.state.dislikes})
        </button>
      </div>
     </div>
     </>
    );
  }
}
export default ContentRating;