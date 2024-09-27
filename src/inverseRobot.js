'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const robotNew = {};

  for (const key in robot) {
    const prop = robot[key];

    if (robotNew.hasOwnProperty(prop)) {
      return null;
    }

    robotNew[prop] = key;
  }

  return robotNew;
}

module.exports = inverseRobot;
