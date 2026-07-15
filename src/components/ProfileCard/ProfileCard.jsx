import { useState } from 'react'
import Button from '../Button/Button.jsx'

function ProfileCard() {
    const[profileCard, setProfileCard] = useState({
        name: 'Jack',
        age: 25,
        job: 'Frontend developer'
    })

    const updateJob = () => {
        setProfileCard(prev => ({
            ...prev, job: 'Senior Frontend Developer'
        }));

        alert('Congratulations!')
    };

    return(
        <div>
            <h3>Profile Card</h3>
            <p>Name: {profileCard.name} </p>
            <p>Age: {profileCard.age}</p>
            <p>Job: {profileCard.job}</p>

            <Button onClick={updateJob} label={'Promotion!'} />
        </div>
    );
}

export default ProfileCard