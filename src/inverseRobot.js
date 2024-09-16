'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const newRobot = {};
  const keys = Object.values(robot);
  const values = Object.keys(robot);

  for (let i = 0; i < keys.length; i++) {
    if (newRobot.hasOwnProperty(robot[values[i]])) {
      return null;
    }
    newRobot[keys[i]] = values[i];
  }

  return newRobot;
}

module.exports = inverseRobot;
