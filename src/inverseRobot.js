'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  // write code here
  const inversed = {};

  for (const property in robot) {
    if (robot[property] in inversed) {
      return null;
    }
    inversed[robot[property]] = property;
  }

  return inversed;
}

module.exports = inverseRobot;
