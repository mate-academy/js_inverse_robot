'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const newRobot = {};
  const keys = Object.keys(robot);
  const values = Object.values(robot);

  if (keys.length === 0) {
    return {};
  }

  for (let i = 0; i < keys.length; i++) {
    if (newRobot.hasOwnProperty(values[i])) {
      return null;
    } else {
      newRobot[values[i]] = keys[i];
    }
  }

  return newRobot;
}

module.exports = inverseRobot;
