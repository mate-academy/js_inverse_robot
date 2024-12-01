'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const newRobot = {};

  for (const key in robot) {
    const newProp = robot[key];

    if (newRobot.hasOwnProperty(newProp)) {
      return null;
    }

    newRobot[newProp] = key;
  }

  return newRobot;
}

module.exports = inverseRobot;
