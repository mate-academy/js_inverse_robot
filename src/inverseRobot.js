'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const robotBackwards = {};

  for (const key of Object.keys(robot)) {
    if (robotBackwards.hasOwnProperty(robot[key])) {
      return null;
    }

    robotBackwards[robot[key]] = key;
  }

  return robotBackwards;
}

module.exports = inverseRobot;
