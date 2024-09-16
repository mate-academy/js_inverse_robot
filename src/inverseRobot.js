'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const newRobot = {};

  for (const prop in robot) {
    const newProp = robot[prop];

    if (newRobot.hasOwnProperty(newProp)) {
      return null;
    }

    newRobot[newProp] = prop;
  }

  return newRobot;
}

module.exports = inverseRobot;
