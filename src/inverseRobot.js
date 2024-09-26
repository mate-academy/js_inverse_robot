'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const correctRobot = {};
  const values = Object.keys(robot);
  const keys = Object.values(robot);

  for (let i = 0; i < values.length; i++) {
    if (correctRobot.hasOwnProperty(keys[i])) {
      return null;
    }
    correctRobot[keys[i]] = values[i];
  }

  return correctRobot;
}

module.exports = inverseRobot;
