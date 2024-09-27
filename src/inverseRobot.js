'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const robotValues = [];

  for (const key in robot) {
    if (robotValues.includes(robot[key])) {
      return null;
    }

    robotValues.push(robot[key]);
  }

  const invRobot = {};

  for (const key in robot) {
    invRobot[robot[key]] = key;
  }

  return invRobot;
}

module.exports = inverseRobot;
