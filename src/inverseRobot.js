'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const robotClone = {};

  for (const key in robot) {
    if (robotClone.hasOwnProperty(robot[key])) {
      return null;
    }

    robotClone[robot[key]] = key;
  }

  return robotClone;
}

module.exports = inverseRobot;
