'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const values = Object.values(robot);
  const keys = Object.keys(robot);
  const copyRobot = {};

  for (let i = 0; i < values.length; i++) {
    if (copyRobot.hasOwnProperty(values[i])) {
      return null;
    }

    copyRobot[values[i]] = keys[i];
  }

  return copyRobot;
}

module.exports = inverseRobot;
