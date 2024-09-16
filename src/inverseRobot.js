'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  // write code here
  const newRobot = {};

  for (const key in robot) {
    const prop = robot[key];

    if (newRobot.hasOwnProperty([prop])) {
      return null;
    }
    newRobot[prop] = key;
  }

  return newRobot;
}

module.exports = inverseRobot;
