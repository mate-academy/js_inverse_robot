'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const obj = {};

  for (const element in robot) {
    if (robot[element] in obj) {
      return null;
    }
    obj[robot[element]] = element;
  }

  return obj;
}

module.exports = inverseRobot;
