'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const newRobot = {};

  for (const key in robot) {
    const keyOfRobot = robot[key];

    if (newRobot.hasOwnProperty(keyOfRobot)) {
      return null;
    }
    newRobot[keyOfRobot] = key;
  }

  return newRobot;
}

module.exports = inverseRobot;
