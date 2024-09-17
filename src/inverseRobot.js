'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  let newKey = '';
  const newRobot = {};

  for (const key in robot) {
    newKey = robot[key];

    if (newRobot[newKey]) {
      return null;
    }

    newRobot[newKey] = key;
  }

  return newRobot;
}

module.exports = inverseRobot;
