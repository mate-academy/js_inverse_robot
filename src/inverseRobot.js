'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  // write code here
  const obj = {};

  for (const [key, value] of Object.entries(robot)) {
    if (obj[value]) {
      return null;
    }
    Object.assign(obj, { [value]: key });
  }

  return obj;
}

module.exports = inverseRobot;
