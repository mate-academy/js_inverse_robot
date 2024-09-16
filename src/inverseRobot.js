'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  // write code here
  const values = Object.entries(robot);
  const newRobot = {};

  for (const item of values) {
    if (newRobot.hasOwnProperty(item[1])) {
      return null;
    }
    newRobot[item[1]] = item[0];
  }

  return newRobot;
}

module.exports = inverseRobot;
