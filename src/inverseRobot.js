'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const robotNew = {};

  for (const key in robot) {
    const propertyName = key;
    const propertyValue = robot[key];

    if (robotNew[propertyValue] !== undefined) {
      return null;
    } else {
      robotNew[propertyValue] = propertyName;
    }
  }

  return robotNew;
}

module.exports = inverseRobot;
