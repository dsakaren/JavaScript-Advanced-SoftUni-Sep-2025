function roadRadar(currentSpeed, rideArea) {

    let speedLimit = 0;
    let outputString = '';
    // let speedDifference = 0;

    if (rideArea === 'residential') {
        speedLimit = 20;
    } else if (rideArea === 'city') {
        speedLimit = 50;
    } else if (rideArea === 'interstate') {
        speedLimit = 90;
    } else if (rideArea === 'motorway') {
        speedLimit = 130;
    }

    if (currentSpeed <= speedLimit) {
        outputString = `Driving ${currentSpeed} km/h in a ${speedLimit} zone`;
    } else {
        let speedDifference = Math.abs(speedLimit - currentSpeed);
        let messageStatus = '';
        if (speedDifference <= 20) {
            messageStatus = 'speeding';
        } else if (speedDifference <= 40) {
            messageStatus = 'excessive speeding'; 
        } else {
            messageStatus = 'reckless driving';
        }
        outputString = `The speed is ${speedDifference} km/h faster than the allowed speed of ${speedLimit} - ${messageStatus}`;
    }

    console.log(outputString);

}
