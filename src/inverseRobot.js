'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const NewObject = {};

  for (const property in robot) {
    if (NewObject.hasOwnProperty(robot[property])) {
      return null;
    } else {
      NewObject[robot[property]] = property;
    }
  }

  return NewObject;
}

module.exports = inverseRobot;
