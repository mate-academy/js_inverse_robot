'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  // write code here
  const robotCopy = {};

  for (const key in robot) {
    const newKey = robot[key];

    if (robotCopy.hasOwnProperty(newKey)) {
      return null;
    }

    robotCopy[newKey] = key;
  }

  return robotCopy;
}

module.exports = inverseRobot;
