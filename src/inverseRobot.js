'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const robotValuesArr = Object.values(robot);
  const robotKeysArr = Object.keys(robot);
  const newObj = {};

  for (let i = 0; i < robotKeysArr.length; i++) {
    if (newObj.hasOwnProperty(robotValuesArr[i])) {
      return null;
    }

    newObj[robotValuesArr[i]] = robotKeysArr[i];
  }

  return newObj;
}

module.exports = inverseRobot;
