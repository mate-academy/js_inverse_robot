'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const robotInversed = {};

  // Checking for repeated values inside a source object
  const robotValuesArray = Object.values(robot);

  robotValuesArray.sort();

  for (let i = 1; i < robotValuesArray.length; i++) {
    if (robotValuesArray[i - 1] === robotValuesArray[i]) {
      return null;
    }
  }

  // Changing places of keys and their values in a target object
  for (const key in robot) {
    const objKey = robot[key];
    const objValue = key;

    robotInversed[objKey] = objValue;
  }

  return robotInversed;
}

module.exports = inverseRobot;
