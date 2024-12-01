'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const result = {};

  for (const property in robot) {
    if (!(robot[property] in result)) {
      result[robot[property]] = property;
    } else {
      return null;
    }
  }

  return result;
}

module.exports = inverseRobot;
