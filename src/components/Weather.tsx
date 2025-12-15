import { weather } from './data';

export default function Weather() {
    return(
        <>
            <img src='' />
            <div>{weather[0].text}</div>
            <div>{weather[1].text}</div>
            <div>{weather[2].text}</div>
        </>
    )    
}